const texts = {
  //BARRA DE NAVEGACION
  navbar: {
    title: "TITULO ESPAÑOL",
    dashboard: "Tablero",
    aproves: "Aprobaciones",
    docs:'Documentos',
    config: "Configuración",
  },
  //PANTALLA LOGIN
  login: {
    welcome:"Bienvenido",
    title: "Inicia sesión",
    subtitle: "Ingresa tus datos para continuar",
    emailPlaceholder: "Correo electrónico",
    passwordPlaceholder: "Contraseña",
    button: "Entrar",
    forgotPassword: "¿Olvidaste tu contraseña?",
  },
  //PANTALLA CONFIGURACION
  config:{
    title:'Configuración',
    langTitle:'Idiomas',
    lang_description:'Selecciona un idioma:',
    themeTitle:'Temas',
    theme_description:'Selecciona un tema:',
    lang:{
      esp:{esp:'Español', label:'Cambiar a español'},
      eng:{eng:'English', label:'Switch to english'},
      fra:{fra:'Francais', label:'Cambiar a frances'},
    },
    themes:{
      light:'Tema Claro',
      dark:'Tema Oscuro',
      dom:'Tema Cultural',
    }
  },
  // DASHBOARD
  dashboard:{
    dashTitle:'Tablero',
    mydocs:'Mis documentos',
    mydocs_description:'Consulta y gestiona todos tus documentos.',
    pending:'Pendientes',
    pending_description:'Revisa documentos por aprobar.',
    NEwDoc:'Nuevo Documento',
    NewDocs_description:'Sube nuevos archivos al sistema.'
    
  }
};

export default texts;
