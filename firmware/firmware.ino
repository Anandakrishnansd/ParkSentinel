/*
 * ParkSentinel - IoT Bike Parking Security System
 * ESP32 Hardware Firmware
 *
 * Components:
 * - RFID RC522 Reader (Authentication)
 * - Servo Motor (Lock Mechanism)
 * - Vibration Sensor / Accelerometer (Theft Detection)
 * - IR Sensor (Bike Presence Detection)
 * - Buzzer & LEDs (Local Indicators)
 */

#include <SPI.h>
#include <MFRC522.h>
#include <ESP32Servo.h>
#include <WiFi.h>
#include <HTTPClient.h>

// PIN Configurations
#define SS_PIN          21
#define RST_PIN         22
#define SERVO_PIN       18
#define VIBRATION_PIN   34
#define IR_PIN          35
#define BUZZER_PIN      25
#define LED_GREEN       26
#define LED_RED         27

// WiFi credentials
const char* ssid = "ParkSentinel_WiFi";
const char* password = "SecureBikeParking";

// API endpoints
const char* backendLockUrl = "http://192.168.1.100:8080/api/parking/lock";
const char* backendStatusUrl = "http://192.168.1.100:8080/api/parking/status";
const char* aiPredictionUrl = "http://192.168.1.100:8080/api/ai/predict-theft";

MFRC522 mfrc522(SS_PIN, RST_PIN);
Servo lockServo;

bool isLocked = false;
bool isBikePresent = false;
int failedAuthAttempts = 0;

void setup() {
  Serial.begin(115200);
  SPI.begin();
  mfrc522.PCD_Init();
  
  lockServo.attach(SERVO_PIN);
  lockServo.write(0); // Unlocked position
  
  pinMode(VIBRATION_PIN, INPUT);
  pinMode(IR_PIN, INPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(LED_GREEN, OUTPUT);
  pinMode(LED_RED, OUTPUT);
  
  digitalWrite(LED_GREEN, HIGH); // Stand available/ready
  digitalWrite(LED_RED, LOW);
  
  connectWiFi();
  Serial.println("ParkSentinel Node Initialized.");
}

void loop() {
  // 1. Monitor Bike Presence (IR Sensor)
  bool currentPresence = (digitalRead(IR_PIN) == LOW); // LOW typically means blocked/object detected
  if (currentPresence != isBikePresent) {
    isBikePresent = currentPresence;
    Serial.print("Bike Presence Changed: ");
    Serial.println(isBikePresent ? "Present" : "Absent");
    sendTelemetryUpdate();
  }

  // 2. Read RFID Authentication
  if (mfrc522.PICC_IsNewCardPresent() && mfrc522.PICC_ReadCardSerial()) {
    String rfidTag = "";
    for (byte i = 0; i < mfrc522.uid.size; i++) {
      rfidTag += String(mfrc522.uid.uidByte[i] < 0x10 ? "0" : "");
      rfidTag += String(mfrc522.uid.uidByte[i], HEX);
    }
    rfidTag.toUpperCase();
    Serial.print("RFID Scan Detected: Tag = ");
    Serial.println(rfidTag);

    handleAuthentication(rfidTag);
    mfrc522.PICC_HaltA();
  }

  // 3. Monitor Vibration Sensor if Locked
  if (isLocked) {
    int vibrationVal = digitalRead(VIBRATION_PIN);
    if (vibrationVal == HIGH) {
      Serial.println("WARNING: Vibration Detected on Locked Bike!");
      triggerVibrationAlert();
    }
  }

  delay(200);
}

void connectWiFi() {
  Serial.print("Connecting to WiFi");
  WiFi.begin(ssid, password);
  int retry = 0;
  while (WiFi.status() != WL_CONNECTED && retry < 15) {
    delay(500);
    Serial.print(".");
    retry++;
  }
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nWiFi Connected. IP: " + WiFi.localIP().toString());
  } else {
    Serial.println("\nWiFi Connection Failed (Running standalone mode)");
  }
}

void handleAuthentication(String rfidTag) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(backendStatusUrl); // Real firmware checks RFID credentials
    http.addHeader("Content-Type", "application/json");
    
    String payload = "{\"rfidTag\":\"" + rfidTag + "\"}";
    int httpResponseCode = http.POST(payload);
    
    if (httpResponseCode == 200) {
      // Toggle lock status on successful authentication
      toggleLock();
      failedAuthAttempts = 0;
    } else {
      failedAuthAttempts++;
      Serial.println("Authentication Failed! Attempt count: " + String(failedAuthAttempts));
      triggerAccessWarning();
      if (failedAuthAttempts >= 3) {
        reportSuspiciousActivity("Repeated Auth Failures");
      }
    }
    http.end();
  } else {
    // Standalone fallback: Allow any card to toggle lock for prototype demo
    toggleLock();
  }
}

void toggleLock() {
  isLocked = !isLocked;
  if (isLocked) {
    lockServo.write(90); // Lock positions
    digitalWrite(LED_GREEN, LOW);
    digitalWrite(LED_RED, HIGH);
    tone(BUZZER_PIN, 1000, 200);
    Serial.println("STAND LOCKED");
  } else {
    lockServo.write(0); // Unlock position
    digitalWrite(LED_GREEN, HIGH);
    digitalWrite(LED_RED, LOW);
    tone(BUZZER_PIN, 1200, 200);
    delay(150);
    tone(BUZZER_PIN, 1500, 200);
    Serial.println("STAND UNLOCKED");
  }
  sendTelemetryUpdate();
}

void triggerVibrationAlert() {
  digitalWrite(LED_RED, HIGH);
  tone(BUZZER_PIN, 2000, 100); // Beep warning
  
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(aiPredictionUrl);
    http.addHeader("Content-Type", "application/json");
    
    String payload = "{\"vibration\":8.5,\"failedUnlocks\":" + String(failedAuthAttempts) + ",\"movedWithoutAuth\":" + String(!isLocked && isBikePresent ? "true" : "false") + "}";
    int httpResponseCode = http.POST(payload);
    http.end();
  }
}

void triggerAccessWarning() {
  for (int i = 0; i < 3; i++) {
    digitalWrite(LED_RED, HIGH);
    tone(BUZZER_PIN, 500, 150);
    delay(150);
    digitalWrite(LED_RED, LOW);
    delay(100);
  }
}

void reportSuspiciousActivity(String reason) {
  Serial.println("ALERT: Flagging Suspicious Activity: " + reason);
  // Send notification payload to Spring Boot server
}

void sendTelemetryUpdate() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(backendStatusUrl);
    http.addHeader("Content-Type", "application/json");
    
    String payload = "{\"locked\":" + String(isLocked ? "true" : "false") + ",\"occupied\":" + String(isBikePresent ? "true" : "false") + "}";
    http.POST(payload);
    http.end();
  }
}
