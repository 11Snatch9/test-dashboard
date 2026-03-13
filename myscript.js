document.addEventListener('alpine:init', () => {

  //////////////// PUBLIC FUNCTIONS ////////////////////////


  Alpine.store('publicfun', {
    createAlert(div, message, strong_message, type) {
      //console.log("test here");
      const alertPlaceholder = document.getElementById(`${div}`);
      const wrapper = document.createElement('div');
      wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">`,
        `  <div><strong>${strong_message}</strong>  ${message}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
      ].join('');
      alertPlaceholder.append(wrapper);
      return alertPlaceholder;
    },

    testcheckvariable(var2check) {
      //console.log(var2check);
      if (isNaN(Number(var2check))) {
        this.createAlert("hidden_alert", "Valore non numerico", var2check, "warning");
      } else {
        return var2check;
      }
    },
  });

  ////////////////////////////////////////////////////

  /////////// FOGLIO MOSTRA MOVIMENTI ////////////////

  // 1. Definiamo i dati condivisi come uno Store 
  Alpine.store('sharedvals', {
    input_art: '',
    input_datada: '',
    input_dataa: '',
    input_cli: '',
    input_forn: '',
    input_causale: '',
    input_segno: '',
    input_ordine: '',
    input_lista: '',
    input_qtada: '',
    input_qtaa: '',
  });


  Alpine.data('mybtn2', () => ({
    testprint2console() {
      console.log(
        Alpine.store('sharedvals').input_art,
        Alpine.store('sharedvals').input_datada,
        Alpine.store('sharedvals').input_dataa,
        Alpine.store('sharedvals').input_cli,
        Alpine.store('sharedvals').input_forn,
        this.$store.publicfun.testcheckvariable(Alpine.store('sharedvals').input_qtada),
        this.$store.publicfun.testcheckvariable(Alpine.store('sharedvals').input_qtaa));
    },

  }));

  Alpine.data('myinput', () => ({
    changeValue(value1, value2) {
      Alpine.store('sharedvals')[value2] = value1;
      //console.log(Alpine.store('sharedvals')[value2]);
    }
  }));

  // 2. Registriamo il componente di testo
  Alpine.data('mytext1', () => ({
    input_art: '',
    isInvalid: false,
    timer: null,

    changeStruttura(value1) {
      //console.log('value:', value1);
      //console.log('test 1:', Alpine.store('sharedvals').input_art);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => { this.changetext(value1); }, 2000);
      // Accedi allo store globale
      Alpine.store('sharedvals').input_art = value1;
    },

    changetext(value) {
      this.isInvalid = value.length < 3;
    }
  }));

  // 3. Registriamo il componente bottone
  Alpine.data('mybtn1', () => ({
    updateTextLabel(el, value1, value2) {
      el.innerText = (el.innerText === value1) ? value2 : value1;
    }
  }));

  ///////////////////////////////////////////////////////////////

  ///////////// FOGLIO AGGIUNGI MOVIMENTI //////////////////////

  // 1. Definiamo i dati condivisi come uno Store 
  Alpine.store('sharedvals_mov', {
    input_art: '',
    input_segno: '',
    input_qta: '',
  });

  //gestione dropdown element
  Alpine.data('mydropdownfun', () => ({
    updateValue(id_drop, id_input) {
      console.log(id_drop);
      //const input = document.getElementById([id_drop]).value;
      const input = document.getElementById("input-dropdown1").value;
      console.log(input);
      Alpine.store('sharedvals_mov')[id_input] = input;
    }
  }))

  Alpine.data('mybtn3', () => ({
    testprint2console() {
      console.log("test");
      console.log(Alpine.store('sharedvals_mov').input_art, Alpine.store('sharedvals_mov').input_segno, Alpine.store('sharedvals_mov').input_qta);
      this.$store.publicfun.createAlert("hidden_alert", "Valore inserito correttamente!", '', "success");
    }
  }));

  Alpine.data('myalert', () => ({
    loadHTML(file_name, id2pass) {
      fetch(file_name)
        .then(response => { if (response.status === 404) { this.$store.publicfun.createAlert('Errore nel caricamento della pagina', 'Attenzione!', 'warning'); throw new Error(`HTTP error! Status: ${response.status}`); } return response.text(); })
        //throws error if file not found
        .then(data => {
          document.getElementById(id2pass).innerHTML = data;
          //load content of file into const and split
          const myRow = (document.getElementById("row2import").value).split("%");
          //create alert based on the content of the file
          $store.publicfun.createAlert(myRow[1], myRow[0], myRow[2]);
        })
        .catch(err => console.error(`Error loading file: file ${file_name} not found`));
      //hide spinner and text
      document.getElementById("load").innerHTML = "";
      document.getElementById("loader").style.display = "none";
    }
  }));

  ///////////////////////////////////////////////////////////////

});

document.addEventListener("htmx:afterSettle", (event) => {
  /*document.addEventListener("htmx:afterSettle", (event) => {
      // Forza Alpine a processare tutto ciò che è nuovo dentro il target di HTMX
      if (window.Alpine) {
          window.Alpine.initTree(event.detail.target); 
      }
  });*/
  if (window.Alpine) {
    queueMicrotask(() => {
      Alpine.initTree(event.detail.target);
    });
  }
});




/*
window.mytext1 = () => ({

  input1: '',
  isInvalid: false,
  timer: null,

  changeStruttura(value1) {
    console.log('value:', value1);
    console.log('test 1:', window.sharedvals.input1);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.changetext(value1); }, 2000); // <-- debounce
    window.sharedvals.input1 = this.input1;
    console.log('test 2:', window.sharedvals.input1);
  },

  changetext(value) {
    console.log('Debounced value:', value);
    this.isInvalid = value.length < 3;
  }
  //end window  
});

//factory function to create object for alpine
window.sharedvals = {
  input1: '',
  input2: '',
  input3: '',

  testprint2console() {
    console.log(this.input1);
    console.log(this.input2);
    console.log(this.input3);
  }
};

window.mybtn1 = () => ({

  /*buttonLabel: "Mostra filtri",

  toggleLabel() {
    this.buttonLabel === "Mostra filtri" ? "Nascondi filtri" : "Mostra filtri";
  },

  updateTextLabel(content, value1, value2) {
    console.log(content.innerText);
    if (content.innerText == value1) {
      content.innerText = value2;
    } else {
      content.innerText = value1;
    }
  },
});
*/