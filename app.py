from flask import Flask, render_template, request, redirect

app = Flask(__name__)

# ----- ROUTES -----
@app.route('/', methods=['GET','POST'])
def login():
    error = False
    if request.method == 'POST':
        if request.form['password'] == "13052006":
            return redirect('/home')
        else:
            error = True
    return render_template('login.html', error=error)

@app.route('/home')
def home():
    return render_template('index.html')

# ----- RUN SERVER -----
if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
    