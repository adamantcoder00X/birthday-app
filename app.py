from flask import Flask, render_template, request, redirect

app = Flask(__name__)

@app.route('/', methods=['GET','POST'])
def login():
    error = False  # default: no error
    if request.method == 'POST':
        if request.form['password'] == "13052006":
            return redirect('/home')
        else:
            error = True  # wrong password
    # On GET request (refresh), error stays False
    return render_template('login.html', error=error)

@app.route('/home')
def home():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True)