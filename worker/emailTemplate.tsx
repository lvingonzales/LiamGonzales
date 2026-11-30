type EmailProps = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

export default function EmailTemplate({
  name,
  email,
  phone,
  subject,
  message,
}: EmailProps) {
  return (
    <div>
      <h2>Message from {name}</h2>
      <h1>{subject}</h1>
      <p>{message}</p>
      <div>
        <p>Contact:</p>
        <ul>
          <li>Email: {email}</li>
          <li>Phone: {phone}</li>
        </ul>
      </div>
    </div>
  );
}
