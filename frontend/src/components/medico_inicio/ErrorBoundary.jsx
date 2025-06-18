import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Puedes enviar el error a un servicio externo aquí si lo deseas
    // console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div style={{color: 'red', padding: 20}}><h2>Ocurrió un error inesperado.</h2><p>Por favor, recarga la página o contacta al soporte.</p></div>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
