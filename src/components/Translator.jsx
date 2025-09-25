import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Translator = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTranslate = async () => {
    if (!inputText) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        'https://api-free.deepl.com/v2/translate', 
        null,
        {
          params: {
            auth_key: 'your_deepl_api_key',
            text: inputText,
            target_lang: 'EN',
          },
        }
      );
      setTranslatedText(response.data.translations[0].text);
    } catch (err) {
      setError('Translation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="max-w-4xl mx-auto p-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1 
        className="text-3xl font-bold text-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Text Translator
      </motion.h1>

      <motion.textarea
        className="w-full p-2 border border-gray-300 rounded mb-4"
        rows="4"
        placeholder="Enter text to translate"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      />

      <div className="flex justify-center mb-4">
        <motion.button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={handleTranslate}
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? 'Translating...' : 'Translate'}
        </motion.button>
      </div>

      {error && <p className="text-red-500 text-center">{error}</p>}

      {translatedText && (
        <motion.div 
          className="mt-4 p-4 border border-gray-300 rounded"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xl font-semibold">Translated Text:</h2>
          <p>{translatedText}</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Translator;
