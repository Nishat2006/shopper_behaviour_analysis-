from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Load data
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')

def load_csv(filename):
    try:
        return pd.read_csv(os.path.join(DATA_DIR, filename))
    except Exception as e:
        print(f"Error loading {filename}: {e}")
        return pd.DataFrame()

@app.route('/api/segments', methods=['GET'])
def get_segments():
    """Get all customer segments"""
    try:
        df = load_csv('persona_profiles.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        segments = df['segment_name'].dropna().unique().tolist()
        return jsonify(segments)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/personas', methods=['GET'])
def get_personas():
    """Get all persona profiles"""
    try:
        df = load_csv('persona_profiles.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        personas = df.to_dict('records')
        return jsonify(personas)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/persona/<segment_name>', methods=['GET'])
def get_persona_by_segment(segment_name):
    """Get persona details for a specific segment"""
    try:
        df = load_csv('persona_profiles.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        persona = df[df['segment_name'] == segment_name]
        if persona.empty:
            return jsonify({"error": "Segment not found"}), 404
        
        return jsonify(persona.iloc[0].to_dict())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/analytics', methods=['GET'])
def get_analytics():
    """Get persona analytics data"""
    try:
        df = load_csv('persona_analytics.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        analytics = df.to_dict('records')
        return jsonify(analytics)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/analytics/<segment_name>', methods=['GET'])
def get_analytics_by_segment(segment_name):
    """Get analytics for a specific segment"""
    try:
        df = load_csv('persona_analytics.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        analytics = df[df['segment_name'] == segment_name]
        if analytics.empty:
            return jsonify({"error": "Segment not found"}), 404
        
        return jsonify(analytics.iloc[0].to_dict())
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/spend-data', methods=['GET'])
def get_spend_data():
    """Get spend data by segment and category"""
    try:
        df = load_csv('segment_category_spend.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        spend_data = df.to_dict('records')
        return jsonify(spend_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/lift-data', methods=['GET'])
def get_lift_data():
    """Get lift data by segment and category"""
    try:
        df = load_csv('segment_category_lift.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        lift_data = df.to_dict('records')
        return jsonify(lift_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/merch-playbook', methods=['GET'])
def get_merch_playbook():
    """Get merchant playbook data"""
    try:
        df = load_csv('merch_playbook.csv')
        if df.empty:
            return jsonify({"error": "No data available"}), 404
        
        # Handle different column names and create standardized structure
        if 'Segment' in df.columns:
            df = df.rename(columns={'Segment': 'segment_name'})
        if 'What to Push' in df.columns:
            df = df.rename(columns={'What to Push': 'what_to_push'})
        if 'What to Avoid' in df.columns:
            df = df.rename(columns={'What to Avoid': 'what_to_avoid'})
        
        # Create more detailed playbook entries
        playbook_data = []
        for _, row in df.iterrows():
            segment = row.get('segment_name', '')
            what_to_push = row.get('what_to_push', '')
            what_to_avoid = row.get('what_to_avoid', '')
            
            # Create multiple action items for each segment
            playbook_data.append({
                'segment_name': segment,
                'action_title': f'Recommended: {what_to_push}',
                'action_type': 'recommendation',
                'description': f'Focus on promoting {what_to_push.lower()} for this segment.',
                'priority': 'high',
                'expected_impact': 'Increased engagement and conversion',
                'timeline': 'Immediate',
                'category': 'promotion'
            })
            
            if what_to_avoid:
                playbook_data.append({
                    'segment_name': segment,
                    'action_title': f'Avoid: {what_to_avoid}',
                    'action_type': 'warning',
                    'description': f'Strategy to avoid: {what_to_avoid.lower()} for this segment.',
                    'priority': 'medium',
                    'expected_impact': 'Prevents customer churn',
                    'timeline': 'Ongoing',
                    'category': 'risk_mitigation'
                })
        
        return jsonify(playbook_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/dashboard-summary', methods=['GET'])
def get_dashboard_summary():
    """Get summary data for dashboard"""
    try:
        personas_df = load_csv('persona_profiles.csv')
        analytics_df = load_csv('persona_analytics.csv')
        spend_df = load_csv('segment_category_spend.csv')
        
        if personas_df.empty or analytics_df.empty or spend_df.empty:
            return jsonify({"error": "No data available"}), 404
        
        # Calculate summary metrics
        total_segments = len(personas_df['segment_name'].unique())
        avg_spend = analytics_df['avg_spend'].mean() if 'avg_spend' in analytics_df.columns else 0
        total_categories = len([col for col in spend_df.columns if col != 'segment_name'])
        
        summary = {
            'total_segments': total_segments,
            'avg_spend': round(avg_spend, 2),
            'total_categories': total_categories,
            'segments': personas_df['segment_name'].dropna().unique().tolist()
        }
        
        return jsonify(summary)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "Shopper Intelligence API is running"})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
