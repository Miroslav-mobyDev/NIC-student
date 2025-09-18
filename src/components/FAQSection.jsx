function FAQSection() {
  const questions = [
    "What is an NFT?",
    "What can I use NFTs for?",
    "What is the difference between an NFT and cryptocurrency?",
    "How much is an NFT worth?",
    "How do I purchase an NFT on your platform?"
  ];

  return (
    <section className="faq">
      <h1 className="faq__title">Frequently Asked</h1>
      <h2 className="faq__subtitle">Questions</h2>

      <ul className="faq__list">
        {questions.map((question, index) => (
          <li className="faq__item" key={index}>
            <div className="faq__question">
              <span>{question}</span>
              <span className="faq__toggle">+</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default FAQSection;

