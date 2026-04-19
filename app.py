from flask import Flask, render_template, request, jsonify, redirect, url_for
import json
import os
import datetime
import random
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler

app = Flask(__name__, static_folder='static', template_folder='.')

# Ensure the data directory exists
if not os.path.exists('data'):
    os.makedirs('data')

# Load or create the companies database
def load_companies():
    if os.path.exists('data/companies.json'):
        with open('data/companies.json', 'r') as f:
            return json.load(f)
    else:
        # Default companies data
        companies = [
            {
                "name": "Tesla Motors",
                "logo": "assets/companies/tesla.svg",
                "industry": "Automotive",
                "score": 4.8,
                "rank": "#1 in Automotive"
            },
            {
                "name": "Siemens",
                "logo": "assets/companies/siemens.svg",
                "industry": "Electronics",
                "score": 4.7,
                "rank": "#1 in Electronics"
            },
            {
                "name": "Boeing",
                "logo": "assets/companies/boeing.svg",
                "industry": "Aerospace",
                "score": 4.6,
                "rank": "#1 in Aerospace"
            },
            {
                "name": "Pfizer",
                "logo": "assets/companies/pfizer.svg",
                "industry": "Pharmaceutical",
                "score": 4.5,
                "rank": "#1 in Pharmaceutical"
            },
            {
                "name": "Toyota",
                "logo": "assets/companies/toyota.svg",
                "industry": "Automotive",
                "score": 4.4,
                "rank": "#2 in Automotive"
            },
            {
                "name": "General Electric",
                "logo": "assets/companies/ge.svg",
                "industry": "Electronics",
                "score": 4.3,
                "rank": "#2 in Electronics"
            },
            {
                "name": "Airbus",
                "logo": "assets/companies/airbus.svg",
                "industry": "Aerospace",
                "score": 4.2,
                "rank": "#2 in Aerospace"
            },
            {
                "name": "Johnson & Johnson",
                "logo": "assets/companies/jnj.svg",
                "industry": "Pharmaceutical",
                "score": 4.1,
                "rank": "#2 in Pharmaceutical"
            },
            {
                "name": "Procter & Gamble",
                "logo": "assets/companies/pg.svg",
                "industry": "Consumer Goods",
                "score": 4.0,
                "rank": "#1 in Consumer Goods"
            },
            {
                "name": "Unilever",
                "logo": "assets/companies/unilever.svg",
                "industry": "Consumer Goods",
                "score": 3.9,
                "rank": "#2 in Consumer Goods"
            },
            {
                "name": "Ford",
                "logo": "assets/companies/ford.svg",
                "industry": "Automotive",
                "score": 3.8,
                "rank": "#3 in Automotive"
            },
            {
                "name": "Philips",
                "logo": "assets/companies/philips.svg",
                "industry": "Electronics",
                "score": 3.7,
                "rank": "#3 in Electronics"
            }
        ]
        save_companies(companies)
        return companies

def save_companies(companies):
    with open('data/companies.json', 'w') as f:
        json.dump(companies, f, indent=2)

# Load or create the assessments database
def load_assessments():
    if os.path.exists('data/assessments.json'):
        with open('data/assessments.json', 'r') as f:
            return json.load(f)
    else:
        return []

def save_assessment(assessment):
    assessments = load_assessments()
    assessments.append(assessment)
    with open('data/assessments.json', 'w') as f:
        json.dump(assessments, f, indent=2)

# AI model for recommendations
class RecommendationEngine:
    def __init__(self):
        # Initialize a simple model
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.scaler = StandardScaler()
        self.trained = False
        
        # Try to load existing assessments for training
        try:
            assessments = load_assessments()
            if len(assessments) > 5:  # Need some minimum data to train
                self._train_model(assessments)
        except:
            pass
    
    def _train_model(self, assessments):
        # Extract features and target from assessments
        X = []
        for assessment in assessments:
            params = assessment['parameters']
            X.append([
                params['automation'], params['iot'], params['ai'], 
                params['bigData'], params['cloud'], params['cybersecurity'],
                params['additive'], params['digitalTwin'], params['materials'],
                params['maintenance']
            ])
        
        X = np.array(X)
        self.scaler.fit(X)
        X_scaled = self.scaler.transform(X)
        
        # Train model on each parameter to predict improvements
        self.model.fit(X_scaled, X)
        self.trained = True
    
    def get_recommendations(self, parameters):
        # Convert parameters to list in correct order
        params_list = [
            parameters['automation'], parameters['iot'], parameters['ai'], 
            parameters['bigData'], parameters['cloud'], parameters['cybersecurity'],
            parameters['additive'], parameters['digitalTwin'], parameters['materials'],
            parameters['maintenance']
        ]
        
        # If model not trained, return rule-based recommendations
        if not self.trained:
            return self._get_rule_based_recommendations(params_list)
        
        # Scale input
        X = np.array([params_list])
        X_scaled = self.scaler.transform(X)
        
        # Predict optimal values
        optimal_values = self.model.predict(X_scaled)[0]
        
        # Find biggest gaps between current and optimal
        gaps = optimal_values - params_list
        param_names = [
            'automation', 'iot', 'ai', 'bigData', 'cloud', 'cybersecurity',
            'additive', 'digitalTwin', 'materials', 'maintenance'
        ]
        
        # Sort parameters by gap size
        recommendations = []
        for i, gap in enumerate(gaps):
            if gap > 0.5:  # Only recommend if gap is significant
                recommendations.append({
                    'parameter': param_names[i],
                    'current': params_list[i],
                    'target': min(5, params_list[i] + gap),
                    'priority': 'high' if gap > 1.5 else 'medium' if gap > 1.0 else 'low'
                })
        
        # If no significant gaps, add some general recommendations
        if not recommendations:
            return self._get_rule_based_recommendations(params_list)
        
        return recommendations[:3]  # Return top 3 recommendations
    
    def _get_rule_based_recommendations(self, params_list):
        # Simple rule-based recommendations when model isn't trained
        recommendations = []
        param_names = [
            'automation', 'iot', 'ai', 'bigData', 'cloud', 'cybersecurity',
            'additive', 'digitalTwin', 'materials', 'maintenance'
        ]
        
        # Find the lowest scoring parameters
        param_scores = [(param_names[i], score) for i, score in enumerate(params_list)]
        param_scores.sort(key=lambda x: x[1])
        
        # Generate recommendations for the lowest scoring parameters
        for param, score in param_scores[:3]:
            if score < 4:  # Only recommend if not already high
                recommendations.append({
                    'parameter': param,
                    'current': score,
                    'target': min(5, score + 1.5),
                    'priority': 'high' if score < 2 else 'medium' if score < 3 else 'low'
                })
        
        return recommendations

# Initialize recommendation engine
recommendation_engine = RecommendationEngine()

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/results')
def results():
    return render_template('results.html')

@app.route('/api/companies')
def api_companies():
    companies = load_companies()
    return jsonify(companies)

@app.route('/api/submit_assessment', methods=['POST'])
def submit_assessment():
    data = request.json
    
    # Calculate overall score
    params = data['parameters']
    param_values = [
        params['automation'], params['iot'], params['ai'], 
        params['bigData'], params['cloud'], params['cybersecurity'],
        params['additive'], params['digitalTwin'], params['materials'],
        params['maintenance']
    ]
    overall_score = sum(param_values) / len(param_values)
    
    # Generate recommendations
    recommendations = recommendation_engine.get_recommendations(params)
    
    # Create assessment record
    assessment = {
        'id': str(random.randint(10000, 99999)),
        'companyName': data['companyName'],
        'industry': data['industry'],
        'companySize': data['companySize'],
        'email': data['email'],
        'parameters': params,
        'overallScore': overall_score,
        'recommendations': recommendations,
        'date': datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    }
    
    # Save assessment
    save_assessment(assessment)
    
    # Return assessment data with recommendations
    return jsonify({
        'success': True,
        'assessment': assessment
    })

@app.route('/api/assessment/<assessment_id>')
def get_assessment(assessment_id):
    assessments = load_assessments()
    for assessment in assessments:
        if assessment['id'] == assessment_id:
            return jsonify(assessment)
    return jsonify({'error': 'Assessment not found'}), 404

@app.route('/api/industry_data')
def industry_data():
    # Mock data for industry averages and benchmarks
    industries = ['automotive', 'aerospace', 'electronics', 'pharma', 'consumer', 'other']
    data = {}
    
    for industry in industries:
        data[industry] = {
            'average': {
                'automation': round(random.uniform(2.0, 3.5), 1),
                'iot': round(random.uniform(2.0, 3.5), 1),
                'ai': round(random.uniform(2.0, 3.5), 1),
                'bigData': round(random.uniform(2.0, 3.5), 1),
                'cloud': round(random.uniform(2.5, 3.5), 1),
                'cybersecurity': round(random.uniform(2.5, 3.5), 1),
                'additive': round(random.uniform(1.5, 3.0), 1),
                'digitalTwin': round(random.uniform(1.5, 3.0), 1),
                'materials': round(random.uniform(2.0, 3.0), 1),
                'maintenance': round(random.uniform(2.0, 3.5), 1)
            },
            'best': {
                'automation': round(random.uniform(4.0, 5.0), 1),
                'iot': round(random.uniform(4.0, 5.0), 1),
                'ai': round(random.uniform(4.0, 5.0), 1),
                'bigData': round(random.uniform(4.0, 5.0), 1),
                'cloud': round(random.uniform(4.5, 5.0), 1),
                'cybersecurity': round(random.uniform(4.5, 5.0), 1),
                'additive': round(random.uniform(3.8, 5.0), 1),
                'digitalTwin': round(random.uniform(3.8, 5.0), 1),
                'materials': round(random.uniform(4.0, 5.0), 1),
                'maintenance': round(random.uniform(4.0, 5.0), 1)
            }
        }
    
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)

