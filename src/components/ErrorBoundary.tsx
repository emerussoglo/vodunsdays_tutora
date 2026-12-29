import React from 'react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || "Une erreur inattendue s'est produite.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E5E3DC] rounded-2xl p-8 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#EEF4F0] text-[#0A6836] flex items-center justify-center">
              <i className="fa-solid fa-circle-exclamation text-xl" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#0A2E1C] mb-2">
              Interruption momentanée de l'affichage
            </h1>
            <p className="text-sm text-[#5A625B] mb-6 leading-relaxed">
              Une erreur technique est survenue lors du chargement de cette vue. Vous pouvez
              recharger la page pour revenir à l'accueil des Vodun Days.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.hash = '';
                window.location.reload();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A2E1C] text-white text-sm font-semibold hover:bg-[#0A6836] transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-house" aria-hidden="true" />
              <span>Revenir à l'accueil</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
