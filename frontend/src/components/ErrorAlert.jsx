function ErrorAlert({ message }) {
  return (
    <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-600 text-center">

      {message}

    </div>
  );
}

export default ErrorAlert;