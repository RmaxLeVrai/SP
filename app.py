from flask import Flask, render_template, request, jsonify
import json
import os

app = Flask(__name__)

RESULTS_FILE = 'results.json'

@app.route('/')
def index():
    # Récupère les images disponibles dans le dossier /img
    images = sorted(os.listdir('static/img'))
    return render_template('index.html', images=images)

@app.route('/save', methods=['POST'])
def save():
    data = request.get_json()
    if not data:
        return jsonify({'status': 'error', 'message': 'No data provided'}), 400

    if not os.path.exists(RESULTS_FILE):
        with open(RESULTS_FILE, 'w') as f:
            json.dump([], f)

    with open(RESULTS_FILE, 'r') as f:
        results = json.load(f)

    results.append(data)

    with open(RESULTS_FILE, 'w') as f:
        json.dump(results, f, indent=4)

    return jsonify({'status': 'success'})

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 10000))
    app.run(host='0.0.0.0', port=port)

