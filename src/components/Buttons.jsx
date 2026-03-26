// this component is used to create buttons with consistent styling across the application. It accepts props for className, href, onClick, children, px, and white to customize the button's appearance and behavior. If an href is provided, it renders an anchor tag; otherwise, it renders a button element. The ButtonSvg component is used to add a decorative SVG to the button.

// it is a great reusable button component which teaches me a lot if you forget how it works then just look at the code and try to understand it. It is a great way to learn how to create reusable components in React.

import ButtonSvg from "../assets/svg/ButtonSvg";

const Buttons = ({ className, href, onClick, children, px, white }) => {
  
  const classes = `button relative inline-flex items-center justify-center h-11 transition-colors hover:text-color-1 ${px || "px-7"} ${white ? "text-n-8" : "text-n-1"} ${className || ""}`;

  const spanClasses="relative z-10";

  const renderButton = () => (
    <button className={classes} onClick={onClick}>
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </button>
  );

  const renderLink=()=>(
    <a href={href} className={classes}>
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </a>
  )

  return href ? renderLink() : renderButton();
};

export default Buttons;
