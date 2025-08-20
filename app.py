from flask import Flask, jsonify, render_template
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv("OPENWEATHER_API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

@app.route("/api/weather/<city>")
def get_weather(city):
    try:
        url = f"{BASE_URL}?q={city}&appid={API_KEY}&units=metric"
        response = requests.get(url, timeout=5)
        data = response.json()

        if data.get("cod") != 200:
            return jsonify({"error": data.get("message", "City not found")}), 404

        weather = {
            "city": city.title(),
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "status": data["weather"][0]["description"].title()
        }
        return jsonify(weather)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/")
def index():
    return render_template("dashboard.html", title="Live Weather Dashboard")


if __name__ == "__main__":
    app.run(debug=True)
