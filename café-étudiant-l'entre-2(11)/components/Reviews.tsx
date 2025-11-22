
import React, { useState } from 'react';
import Card from './Card';

const Reviews: React.FC = () => {
  const [rating, setRating] = useState(5);

  return (
    <section className="py-16 px-6 bg-orange-50/30">
      <div className="max-w-4xl mx-auto">
        <Card className="candy-cane-border">
          <h2 className="text-4xl font-bold text-orange-700 mb-8 flex items-center justify-center gap-3 text-center">
            <span className="text-3xl">⭐</span>
            Avis des étudiants
            <span className="text-3xl">⭐</span>
          </h2>
          
          <form 
            name="reviews" 
            method="POST" 
            data-netlify="true" 
            action="/success.html"
            className="mb-8 bg-orange-50 p-6 md:p-8 rounded-2xl border border-orange-100 shadow-inner"
          >
            {/* Champ caché obligatoire pour Netlify */}
            <input type="hidden" name="form-name" value="reviews" />
            
            <h3 className="text-2xl font-bold text-orange-800 mb-6 text-center">Laissez votre avis</h3>
            
            <div className="flex flex-col md:flex-row gap-6 mb-6">
                <div className="flex-1">
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Votre nom</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Ex: Alex"
                        className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all bg-white"
                        required
                    />
                </div>
                <div className="flex-1">
                    <label className="block text-gray-700 font-medium mb-2">Votre note</label>
                    {/* Champ caché pour envoyer la note sélectionnée */}
                    <input type="hidden" name="rating" value={rating} />
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-orange-200">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`text-3xl transition-transform hover:scale-110 focus:outline-none ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                                title={`${star} étoile${star > 1 ? 's' : ''}`}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="mb-6">
                <label htmlFor="comment" className="block text-gray-700 font-medium mb-2">Votre commentaire</label>
                <textarea
                    id="comment"
                    name="comment"
                    placeholder="Qu'avez-vous pensé de l'ambiance, de la nourriture... ?"
                    className="w-full px-4 py-3 rounded-xl border border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all h-32 resize-none bg-white"
                    required
                />
            </div>

            <div className="text-center">
                <button
                    type="submit"
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 mx-auto"
                >
                    Publier l'avis <span className="text-xl">📢</span>
                </button>
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default Reviews;
