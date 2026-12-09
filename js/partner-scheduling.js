const calendlyScriptUrl = 'https://assets.calendly.com/assets/external/widget.js';
const calendlyStyleUrl = 'https://assets.calendly.com/assets/external/widget.css';
let calendlyWidgetPromise;

function isCalendlyUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      (url.hostname === 'calendly.com' || url.hostname.endsWith('.calendly.com'));
  } catch {
    return false;
  }
}

function loadCalendlyWidget() {
  if (window.Calendly?.initPopupWidget) return Promise.resolve(window.Calendly);
  if (calendlyWidgetPromise) return calendlyWidgetPromise;

  calendlyWidgetPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('[data-calendly-widget-stylesheet]')) {
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = calendlyStyleUrl;
      stylesheet.dataset.calendlyWidgetStylesheet = '';
      document.head.append(stylesheet);
    }

    const script = document.createElement('script');
    script.src = calendlyScriptUrl;
    script.async = true;

    const loadTimer = window.setTimeout(() => {
      calendlyWidgetPromise = undefined;
      reject(new Error('Calendly took too long to load.'));
    }, 15000);

    script.onload = () => {
      window.clearTimeout(loadTimer);
      if (window.Calendly?.initPopupWidget) {
        resolve(window.Calendly);
      } else {
        calendlyWidgetPromise = undefined;
        reject(new Error('Calendly loaded without its popup widget.'));
      }
    };

    script.onerror = () => {
      window.clearTimeout(loadTimer);
      calendlyWidgetPromise = undefined;
      reject(new Error('Calendly could not be loaded.'));
    };

    document.head.append(script);
  });

  return calendlyWidgetPromise;
}

function showBookingStatus(button, message) {
  const status = button.closest('.appointment-card').querySelector('.calendly-status');
  status.textContent = message;
  status.hidden = !message;
}

const bookingButtons = document.querySelectorAll('[data-calendly-booking]');

bookingButtons.forEach((button) => {
  const bookingUrl = button.dataset.calendlyBooking;
  if (!isCalendlyUrl(bookingUrl)) {
    showBookingStatus(button, 'This scheduling link is invalid. Please use the direct booking link below.');
    return;
  }

  button.addEventListener('click', () => {
    if (!window.Calendly?.initPopupWidget) {
      showBookingStatus(button, 'The booking calendar is still loading. You can book directly using the link below, or try this button again shortly.');
      return;
    }

    try {
      window.Calendly.initPopupWidget({ url: bookingUrl });
      showBookingStatus(button, '');
    } catch (error) {
      showBookingStatus(button, 'The popup could not be opened. You can book directly using the link below.');
      console.error('Unable to open the Calendly booking popup.', error);
    }
  });
});

if (bookingButtons.length) {
  loadCalendlyWidget().catch((error) => {
    bookingButtons.forEach((button) => {
      showBookingStatus(button, 'The booking popup could not be loaded. You can book directly using the link below.');
    });
    console.error(error);
  });
}
