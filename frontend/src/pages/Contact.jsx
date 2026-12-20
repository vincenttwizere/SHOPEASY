import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

const initialForm = {
  name: '',
  email: '',
  topic: '',
  message: '',
  website: '',
};

const validateField = (field, value) => {
  const trimmedValue = value.trim();

  if (field === 'name' && !trimmedValue) {
    return 'Enter your full name.';
  }

  if (field === 'email') {
    if (!trimmedValue) return 'Enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
      return 'Enter a valid email address.';
    }
  }

  if (field === 'message' && !trimmedValue) {
    return 'Enter a message before sending.';
  }

  return '';
};

async function submitContactMessage(message) {
  // Replace this mock with the store's contact API or email service.
  await new Promise((resolve) => window.setTimeout(resolve, 600));
  return { accepted: true, message };
}

const Contact = ({ submitMessage = submitContactMessage } = {}) => {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Contact SHOPEASY | We are here to help';

    const metaDefinitions = [
      {
        selector: 'meta[name="description"]',
        attribute: 'name',
        key: 'description',
        content:
          'Contact SHOPEASY with a question about an order, delivery, product, or return.',
      },
      {
        selector: 'meta[property="og:title"]',
        attribute: 'property',
        key: 'og:title',
        content: 'Contact SHOPEASY | We are here to help',
      },
      {
        selector: 'meta[property="og:description"]',
        attribute: 'property',
        key: 'og:description',
        content:
          'Contact SHOPEASY with a question about an order, delivery, product, or return.',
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

  const errors = {
    name: validateField('name', form.name),
    email: validateField('email', form.email),
    message: validateField('message', form.message),
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrorMessage('');
    if (touched[name]) {
      setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextTouched = { name: true, email: true, topic: true, message: true };
    setTouched(nextTouched);

    const firstInvalidField = ['name', 'email', 'message'].find(
      (field) => errors[field],
    );

    if (firstInvalidField) {
      const refs = {
        name: nameInputRef,
        email: emailInputRef,
        message: messageInputRef,
      };
      refs[firstInvalidField].current?.focus();
      return;
    }

    if (form.website) {
      setStatus('error');
      setErrorMessage('We could not verify your submission. Please try again.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      await submitMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        topic: form.topic,
        message: form.message.trim(),
      });
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(
        'We could not send your message just now. Please try again.',
      );
    }
  };

  const handleSendAnother = () => {
    setForm(initialForm);
    setTouched({});
    setStatus('idle');
    setErrorMessage('');
  };

  const visibleError = (field) => touched[field] && errors[field];

  return (
    <main className="contact-us">
      <section className="contact-us__hero" aria-labelledby="contact-us-title">
        <div className="contact-us__container">
          <p className="contact-us__eyebrow">Contact SHOPEASY</p>
          <h1 id="contact-us-title">We are here to help.</h1>
          <p>
            Send us a message and a real person from our team will reply within
            [typical reply time].
          </p>
        </div>
      </section>

      <section
        className="contact-us__content"
        aria-labelledby="contact-content-title"
      >
        <div className="contact-us__container contact-us__layout">
          <h2 className="contact-us__visually-hidden" id="contact-content-title">
            Contact information and message form
          </h2>
          <section className="contact-us__form-section" aria-labelledby="contact-form-title">
            <h2 id="contact-form-title">Send us a message</h2>
            {status === 'success' ? (
              <div className="contact-us__success" role="status" aria-live="polite">
                <h3>Thanks, we have your message.</h3>
                <p>
                  We will reply to <strong>{form.email}</strong>.
                </p>
                <button
                  className="contact-us__button"
                  type="button"
                  onClick={handleSendAnother}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-us__form" noValidate onSubmit={handleSubmit}>
                <div className="contact-us__field">
                  <label htmlFor="contact-name">Full name</label>
                  <input
                    autoComplete="name"
                    id="contact-name"
                    name="name"
                    placeholder="Alex Johnson"
                    ref={nameInputRef}
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(visibleError('name'))}
                    aria-describedby={visibleError('name') ? 'contact-name-error' : undefined}
                    required
                  />
                  {visibleError('name') && (
                    <span
                      className="contact-us__field-error"
                      id="contact-name-error"
                      aria-live="polite"
                    >
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact-us__field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    autoComplete="email"
                    id="contact-email"
                    name="email"
                    placeholder="you@example.com"
                    ref={emailInputRef}
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(visibleError('email'))}
                    aria-describedby={visibleError('email') ? 'contact-email-error' : undefined}
                    required
                  />
                  {visibleError('email') && (
                    <span
                      className="contact-us__field-error"
                      id="contact-email-error"
                      aria-live="polite"
                    >
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="contact-us__field">
                  <label htmlFor="contact-topic">Topic</label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                  >
                    <option value="">Choose a topic (optional)</option>
                    <option value="order-delivery">Order or delivery</option>
                    <option value="product-question">Product question</option>
                    <option value="returns-refunds">Returns and refunds</option>
                    <option value="something-else">Something else</option>
                  </select>
                </div>

                <div className="contact-us__field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    ref={messageInputRef}
                    placeholder="How can we help? Include your order number if you have one."
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(visibleError('message'))}
                    aria-describedby={
                      visibleError('message') ? 'contact-message-error' : undefined
                    }
                    required
                  />
                  {visibleError('message') && (
                    <span
                      className="contact-us__field-error"
                      id="contact-message-error"
                      aria-live="polite"
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="contact-us__honeypot" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    autoComplete="off"
                    id="contact-website"
                    name="website"
                    tabIndex={-1}
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                {status === 'error' && (
                  <p className="contact-us__submit-error" role="alert" aria-live="polite">
                    {errorMessage}
                  </p>
                )}

                <button
                  className="contact-us__button"
                  type="submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
              </form>
            )}
          </section>

          <aside className="contact-us__details" aria-labelledby="contact-details-title">
            <h2 id="contact-details-title">Other ways to reach us</h2>
            <address className="contact-us__address">
              <dl className="contact-us__details-list">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:support@shoponline.com">
                      support@shoponline.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href="tel:+250700000000">+250 700 000 000</a>
                  </dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>Kigali, Rwanda</dd>
                </div>
                <div>
                  <dt>Support hours</dt>
                  <dd>[Add support days and hours]</dd>
                </div>
                <div>
                  <dt>Social links</dt>
                  <dd>[Add social profile links]</dd>
                </div>
              </dl>
            </address>

            <div className="contact-us__quick-answer">
              <h3>Looking for a quick answer?</h3>
              <p>
                Browse our common questions before sending us a message.
              </p>
              <Link to="/about#about-us-faq-title">Visit common questions</Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default Contact;
