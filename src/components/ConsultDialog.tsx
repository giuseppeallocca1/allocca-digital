export const CONSULT_PATH = "/consulenza-gratuita";

export const openConsult = () => {
  if (typeof window !== "undefined") {
    window.location.assign(CONSULT_PATH);
  }
};

export const ConsultDialogProvider = () => null;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const ConsultButton = ({ className, children, ...rest }: ButtonProps) => (
  <button type="button" {...rest} onClick={openConsult} className={className}>
    {children}
  </button>
);

export default ConsultDialogProvider;