import speech_recognition as sr
import keyboard
import pyautogui
import time

def record_and_type():
    recognizer = sr.Recognizer()
    mic = sr.Microphone()

    with mic as source:
        print("🎙️ Listening...")
        recognizer.adjust_for_ambient_noise(source)
        audio = recognizer.listen(source)
        print("🛠️ Processing...")

    try:
        text = recognizer.recognize_google(audio)
        print("✅ Recognized Text:", text)
        pyautogui.write(text) 
    except sr.UnknownValueError:
        print("❌ Could not understand audio.")
    except sr.RequestError as e:
        print(f"❌ Could not request results; {e}")


print("🟢 Press Win + Shift to start recording voice input...")

while True:
    if keyboard.is_pressed('windows') and keyboard.is_pressed('shift'):
        record_and_type()
        time.sleep(1.5)  # Avoid multiple triggers
