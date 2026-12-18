import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import './AboutUs.css';

const About = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'About SHOPEASY | Easy, reliable online shopping';

    const metaDefinitions = [
      {
        selector: 'meta[name="description"]',
        attribute: 'name',
        key: 'description',
        content:
          'Learn about SHOPEASY and our commitment to quality products, affordable prices, and a smooth, secure shopping experience.',
      },
      {
        selector: 'meta[property="og:title"]',
        attribute: 'property',
        key: 'og:title',
        content: 'About SHOPEASY | Easy, reliable online shopping',
      },
      {
        selector: 'meta[property="og:description"]',
        attribute: 'property',
        key: 'og:description',
        content:
          'Learn about SHOPEASY and our commitment to quality products, affordable prices, and a smooth, secure shopping experience.',
      },
      {
        selector: 'meta[property="og:type"]',
        attribute: 'property',
        key: 'og:type',
        content: 'website',
      },
    ];

    const previousMeta = metaDefinitions.map((definition) => {
      let element = document.head.querySelector(definition.selector);
      const existed = Boolean(element);
      const previousContent = element?.getAttribute('content');

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(definition.attribute, definition.key);
        document.head.appendChild(element);
      }

      element.setAttribute('content', definition.content);
      return { element, existed, previousContent };
    });

    return () => {
      document.title = previousTitle;
      previousMeta.forEach(({ element, existed, previousContent }) => {
        if (!existed) {
          element.remove();
        } else if (previousContent === null) {
          element.removeAttribute('content');
        } else {
          element.setAttribute('content', previousContent);
        }
      });
    };
  }, []);

  const promises = [
    {
      title: 'Quality products',
      description: 'High-quality products at affordable prices.',
    },
    {
      title: 'Secure and fast payments',
      description: 'A smooth and secure shopping experience.',
    },
    {
      title: 'Reliable delivery',
      description: 'Reliable delivery services for your order.',
    },
    {
      title: 'Customer-first support',
      description: 'Customer satisfaction guides the way we work.',
    },
  ];

  const benefits = [
    {
      title: 'Quality products',
      description: 'A wide range of products at affordable prices.',
    },
    {
      title: 'Secure payments',
      description: 'A smooth and secure shopping experience.',
    },
    {
      title: 'Reliable delivery',
      description: 'Reliable delivery services for your order.',
    },
    {
      title: 'Customer-first support',
      description: 'Trust, transparency, and customer satisfaction.',
    },
  ];

  const steps = [
    {
      title: 'Browse',
      description: 'Explore our range of quality products.',
    },
    {
      title: 'Pay securely',
      description: 'Complete your order through our secure payment process.',
    },
    {
      title: 'Track',
      description: 'Follow your order as it makes its way to you.',
    },
    {
      title: 'Enjoy or return',
      description: 'Enjoy your purchase, or contact us about a return.',
    },
  ];

  const questions = [
    {
      question: 'How do I place an order?',
      answer: '[Add the steps for placing an order here.]',
    },
    {
      question: 'What payment methods can I use?',
      answer: '[List the payment methods available to your customers here.]',
    },
    {
      question: 'How can I track my delivery?',
      answer: '[Explain how customers can check delivery updates here.]',
    },
    {
      question: 'How do I request a return?',
      answer: '[Add your return process and policy details here.]',
    },
  ];

  return (
    <main className="about-us">
      <section className="about-us__hero" aria-labelledby="about-us-title">
        <div className="about-us__container about-us__hero-layout">
          <div className="about-us__hero-copy">
            <p className="about-us__eyebrow">About SHOPEASY</p>
            <h1 id="about-us-title">
              Online shopping that is easy, reliable and fair.
            </h1>
            <p className="about-us__intro">
              We are a modern e-commerce platform dedicated to providing
              high-quality products at affordable prices. Our mission is to make
              online shopping easy, reliable, and accessible for everyone.
            </p>
            <div className="about-us__hero-actions">
              <Link className="about-us__button about-us__button--primary" to="/products">
                Shop now
              </Link>
              <Link className="about-us__button about-us__button--secondary" to="/contact">
                Contact us
              </Link>
            </div>
          </div>

          <aside className="about-us__receipt" aria-labelledby="about-us-promise">
            <h2 id="about-us-promise">Our promise to you</h2>
            <div className="about-us__receipt-divider" aria-hidden="true" />
            <ul className="about-us__promise-list">
              {promises.map((promise) => (
                <li className="about-us__promise" key={promise.title}>
                  <span className="about-us__check" aria-hidden="true">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  <span>
                    <strong>{promise.title}</strong>
                    <span className="about-us__promise-description">
                      {promise.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="about-us__receipt-divider" aria-hidden="true" />
            <div className="about-us__receipt-total">
              <span>Hidden fees</span>
              <strong>0</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className="about-us__story" aria-label="About our company">
        <div className="about-us__container about-us__story-layout">
          <section aria-labelledby="about-us-who">
            <h2 id="about-us-who">Who we are</h2>
            <p>
              SHOPEASY is a modern e-commerce platform dedicated to providing
              high-quality products at affordable prices.
            </p>
            <p>
              We aim to make online shopping easy, reliable, and accessible for
              everyone.
            </p>
          </section>
          <section className="about-us__mission" aria-labelledby="about-us-mission">
            <h2 id="about-us-mission">Our mission</h2>
            <p>
              To connect customers with quality products while delivering a
              smooth and secure shopping experience. We focus on trust,
              transparency, and customer satisfaction.
            </p>
          </section>
        </div>
      </section>

      <section className="about-us__why" aria-labelledby="about-us-why-title">
        <div className="about-us__container">
          <h2 id="about-us-why-title">Why choose us</h2>
          <ul className="about-us__benefits">
            {benefits.map((benefit) => (
              <li className="about-us__benefit" key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-us__steps-section" aria-labelledby="about-us-steps-title">
        <div className="about-us__container">
          <h2 id="about-us-steps-title">How it works</h2>
          <ol className="about-us__steps">
            {steps.map((step, index) => (
              <li className="about-us__step" key={step.title}>
                <span className="about-us__step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-us__faq" aria-labelledby="about-us-faq-title">
        <div className="about-us__container about-us__faq-container">
          <h2 id="about-us-faq-title">Common questions</h2>
          <div className="about-us__questions">
            {questions.map((item) => (
              <details className="about-us__question" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="about-us__cta" aria-labelledby="about-us-cta-title">
        <div className="about-us__container about-us__cta-layout">
          <div className="about-us__cta-copy">
            <h2 id="about-us-cta-title">Ready to start shopping?</h2>
            <p>
              Explore our products or get in touch with the SHOPEASY team.
            </p>
            <Link className="about-us__button about-us__button--brand" to="/products">
              Browse products
            </Link>
          </div>
          <address className="about-us__contact">
            <h3>Contact SHOPEASY</h3>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <Link to="mailto:contact@shopeasy.com">contact@shopeasy.com</Link>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <Link to="tel:+250700000000">+250 700 000 000</Link>
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>Kigali, Rwanda</dd>
              </div>
            </dl>
          </address>
        </div>
      </section>
    </main>
  );
};

export default About;
