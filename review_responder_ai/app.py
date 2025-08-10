from flask import Flask, render_template

# The template_folder is specified relative to the location of this file.
# Since 'templates' is in the same directory, this is correct.
app = Flask(__name__, template_folder='templates')

@app.route('/')
def index():
    """Serves the index.html template."""
    return render_template('index.html')

if __name__ == '__main__':
    # Running on 0.0.0.0 makes the server accessible from outside the container.
    # Using port 8080 as a common practice for web applications.
    app.run(host='0.0.0.0', port=8080, debug=True)
