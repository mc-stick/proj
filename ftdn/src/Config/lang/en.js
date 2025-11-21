const texts = {
  //BARRA DE NAVEGACION
  navbar: {
    title: "English title",
    dashboard: "Dashboard",
    aproves: "Approves",
    docs:'Documents',
    config: "Settings",
  },
  //PANTALLA LOGIN
  login: {
    welcome:"Welcome",
    title: "Login",
    subtitle: "Insert data",
    emailPlaceholder: "E-mail",
    passwordPlaceholder: "Password",
    button: "Login",
    forgotPassword: "¿forget my password?",
  },
  //PANTALLA CONFIGURACION
  config:{
    title:'Settings',
    langTitle:'Language',
    lang_description:'Choose a Language:',
    themeTitle:'Themes',
    theme_description:'Choose a theme:',
    lang:{
      esp:{esp:'Español', label:'Cambiar a español'},
      eng:{eng:'English', label:'Switch to english'},
      fra:{fra:'Francais', label:'Change to frances'},
    },
    themes:{
      light:'Light Theme',
      dark:'Dark theme',
      dom:'Cultural theme',
    }
  },
  // DASHBOARD
  dashboard:{
    dashTitle:'Dashoard',
    mydocs:'My Documents',
    mydocs_description:'Consult and manage documents',
    pending:'Pending',
    pending_description:'review docs',
    NEwDoc:'New Document',
    NewDocs_description:'upload files to system'
    
  }
};

export default texts;
