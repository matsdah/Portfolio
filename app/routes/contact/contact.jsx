import { json } from '@remix-run/cloudflare';
import { Form, useActionData, useNavigation } from '@remix-run/react';
import { useEffect, useRef } from 'react';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { Input } from '~/components/input';
import { PixelIcon } from '~/components/pixel-icon';
import { Text } from '~/components/text';
import { Window } from '~/components/window';
import config from '~/config.json';
import { useFormInput } from '~/hooks';
import { getTranslations, useI18n } from '~/i18n';
import { baseMeta } from '~/utils/meta';
import styles from './contact.module.css';

export const meta = ({ location }) => {
  const { contact } = getTranslations(location.pathname);
  return baseMeta({ title: contact.metaTitle, description: contact.metaDescription });
};

const MAX_EMAIL_LENGTH = 512;
const MAX_MESSAGE_LENGTH = 4096;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function action({ context, request }) {
  const { RESEND_API_KEY, EMAIL, FROM_EMAIL } = context.cloudflare.env;
  const formData = await request.formData();
  const isBot = String(formData.get('name'));
  const email = String(formData.get('email'));
  const message = String(formData.get('message'));
  const errors = {};
  const { errors: text } = getTranslations(new URL(request.url).pathname).contact;

  // Return without sending if a bot trips the honeypot
  if (isBot) return json({ success: true });

  // Handle input validation on the server
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = text.email;
  }

  if (!message) {
    errors.message = text.message;
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    errors.email = text.emailLength(MAX_EMAIL_LENGTH);
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = text.messageLength(MAX_MESSAGE_LENGTH);
  }

  if (Object.keys(errors).length > 0) {
    return json({ errors });
  }

  // Send email via Resend. Its shared address can only send to the account owner's email
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Portfolio <${FROM_EMAIL || 'onboarding@resend.dev'}>`,
        to: [EMAIL],
        reply_to: email,
        subject: `Portfolio message from ${email}`,
        text: `From: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend responded with ${response.status}: ${await response.text()}`);
    }
  } catch (error) {
    console.error(error);
    return json({ errors: { send: text.send } });
  }

  return json({ success: true });
}

export const Contact = () => {
  const { t } = useI18n();
  const actionData = useActionData();

  return (
    <div className={styles.contact}>
      {/* The form needs the Resend credentials, so it's only shown when enabled in the config */}
      {!config.contactForm && <ContactLink />}
      {config.contactForm && !actionData?.success && (
        <Window title={t.contact.title} headingLevel={1} className={styles.window}>
          <ContactForm errors={actionData?.errors} />
        </Window>
      )}
      {config.contactForm && actionData?.success && <Sent />}
      <Footer />
    </div>
  );
};

const ContactLink = () => {
  const { t } = useI18n();

  return (
    <Window
      title={t.contact.title}
      headingLevel={1}
      className={styles.window}
      bodyClassName={styles.dialog}
    >
      <PixelIcon icon="letter" />
      <div className={styles.dialogText}>
        <Text as="p">{t.contact.linkText}</Text>
        <Button className={styles.dialogButton} href={config.linkedin}>
          {t.contact.linkButton}
        </Button>
      </div>
    </Window>
  );
};

const ContactForm = ({ errors }) => {
  const { t } = useI18n();
  const email = useFormInput('');
  const message = useFormInput('');
  const { state } = useNavigation();
  const sending = state === 'submitting';

  return (
    <Form className={styles.form} method="post">
      {/* Hidden honeypot field to identify bots */}
      <Input
        aria-hidden
        className={styles.botkiller}
        label="Name"
        name="name"
        maxLength={MAX_EMAIL_LENGTH}
      />
      <Input
        required
        autoComplete="email"
        label={t.contact.email}
        type="email"
        name="email"
        maxLength={MAX_EMAIL_LENGTH}
        {...email}
        error={errors?.email || email.error}
      />
      <Input
        required
        multiline
        minRows={6}
        autoComplete="off"
        label={t.contact.message}
        name="message"
        maxLength={MAX_MESSAGE_LENGTH}
        {...message}
        error={errors?.message || message.error}
      />
      {!sending && errors?.send && (
        <div className={styles.sendError} role="alert">
          <PixelIcon icon="bomb" />
          <Text>{errors.send}</Text>
        </div>
      )}
      <Button className={styles.submit} type="submit" disabled={sending}>
        {sending ? t.contact.sending : t.contact.submit}
      </Button>
    </Form>
  );
};

const Sent = () => {
  const { t, localize } = useI18n();
  const ref = useRef();

  // The form that had focus is gone, so move focus to the confirmation
  useEffect(() => {
    ref.current.focus();
  }, []);

  return (
    <Window
      title={t.contact.successTitle}
      headingLevel={1}
      className={styles.window}
      bodyClassName={styles.dialog}
    >
      <PixelIcon icon="letter" />
      <div className={styles.dialogText}>
        <p className={styles.dialogMessage} tabIndex={-1} ref={ref}>
          {t.contact.successMessage}
        </p>
        <Button className={styles.dialogButton} href={localize('/')}>
          {t.backToHomepage}
        </Button>
      </div>
    </Window>
  );
};
