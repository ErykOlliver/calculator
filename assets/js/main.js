//Buttons Effect
const btns = document.querySelectorAll('.btn')


btns.forEach((bt) => {
    bt.addEventListener('click', () => {
        bt.classList.add('click');
        setTimeout(() => {
            bt.classList.remove('click');
        }, 80)
    })

    bt.addEventListener('mouseover', () => {
        bt.classList.add('enter');
    })

    bt.addEventListener('mouseleave', () => {
        bt.classList.remove('enter');
    })

})
//----


//Calculator System
function CreateCalculator() {

    return {
        panel: document.querySelector('.panel'),
        Clear: document.querySelector('.btn-cl'),
        del: document.querySelector('.btn-del'),
        ig: document.querySelector('.btn-ig'),

        Start() {
            this.ClickVerificator();
        },

        ClearSystem() {
            this.panel.value = "";
        },

        Del() {
            this.panel.value = this.panel.value.slice(0, -1);
        },

        Account() {
            let account = this.panel.value;

            try {
                account = eval(account);

                if (!account) {
                    return;
                }

                this.panel.value = String(account);
            } catch (err) {
                console.log(err)
            }
        },


        ClickVerificator() {
            document.addEventListener('click', e => {
                const el = e.target;

                if (el.classList.contains('btn-num')) {
                    this.GoToPanel(el.innerText);
                    el.style.backgroundColor = "#00c9a7"
                    setTimeout(() => {
                        el.style.backgroundColor = "white"
                    }, 90)
                }
                
                if (el.classList.contains('btn-cl')) {
                    this.ClearSystem();
                    el.style.backgroundColor = "#ff6f91"
                    setTimeout(() => {
                        el.style.backgroundColor = "white"
                    }, 90)
                }
                
                if (el.classList.contains('btn-del')) {
                    this.Del();
                    el.style.backgroundColor = "#ff6f91"
                    setTimeout(() => {
                        el.style.backgroundColor = "white"
                    }, 90)
                }

                if (el.classList.contains('btn-ig')) {
                    this.Account();
                    el.style.backgroundColor = "#00c9a7"
                    setTimeout(() => {
                        el.style.backgroundColor = "white"
                    }, 90)
                }

            })
        },

        GoToPanel(value) {
            this.panel.value += value;
        },


    };
}

const Calculator = CreateCalculator()
Calculator.Start();
//----