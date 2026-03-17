import quotes from "./quotes.js";
export const getQuote = () => {
    const length = quotes.length;
    const randNum = Math.floor(Math.random() * length);
    const getQuote = quotes[randNum];
    return getQuote;
};
console.log(getQuote());
