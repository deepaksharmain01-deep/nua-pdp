interface Props {
  message: string;
}

const ErrorState = ({
  message,
}: Props) => {
  return (
    <div
      style={{
        padding: "40px",
        color: "red",
      }}
    >
      {message}
    </div>
  );
};

export default ErrorState;