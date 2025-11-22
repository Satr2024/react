
import React from 'react';
import Card from './Card';

const Suggestions: React.FC = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <Card className="candy-cane-border">
          <h2 className="text-4xl font-bold text-orange-700 mb-2 flex items-center justify-center gap-3 text-center">
            <span className="text-3xl">📬</span>
            Boîte à idées
            <span className="text-3xl">💡</span>
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Avez-vous une suggestion pour le café ? Dites-nous tout !
          </p>

          <form 
            name="suggestions" 
            method="POST" 
            data-netlify="true" 
            action="/success.html"
            className="mb-6 max-w-xl mx-auto"
          >
            {/* Champ caché obligatoire pour Netlify */}
            <input type="hidden" name="form-name" value="suggestions" />
            
            <div className="mb-4">
               <label htmlFor="nom" className="block text-gray-700 font-medium mb-2">Votre nom :</label>
               <input
                  id="nom"
                  type="text"
                  name="nom"
                  required
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                />
            </div>
            
            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Votre suggestion :</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Votre suggestion ici..."
                className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all min-h-[120px]"
              ></textarea>
            </div>

            <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition-transform hover:scale-105 shadow-md flex items-center justify-center gap-2"
              >
                Envoyer <span className="text-xl">📨</span>
            </button>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default Suggestions;
