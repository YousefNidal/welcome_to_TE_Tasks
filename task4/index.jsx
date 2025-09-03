import { useState } from "react";


const GenericBlock = ({ mouseEnterCallback, children }) => {
  const [isActive, setActive] = useState(false);

  const mouseEnterHandler = () => {
    setActive(true);
    mouseEnterCallback();
  };

  return (
    <div onMouseEnter={mouseEnterHandler} className={isActive ? "active" : ""}>
      {children}
    </div>
  );
};


export const Block1 = ({ mouseEnterCallback, imgSrc, imgAlt }) => {
  return (
    <GenericBlock mouseEnterCallback={mouseEnterCallback}>
      <img src={imgSrc} alt={imgAlt} />
    </GenericBlock>
  );
};

export const Block2 = ({ mouseEnterCallback, content }) => {
  return (
    <GenericBlock mouseEnterCallback={mouseEnterCallback}>
      <p>{content}</p>
    </GenericBlock>
  );
};

export const Block3 = ({ mouseEnterCallback, userData }) => {
  return (
    <GenericBlock mouseEnterCallback={mouseEnterCallback}>
      <address>
        country: {userData.country}, street: {userData.street}
      </address>
    </GenericBlock>
  );
};