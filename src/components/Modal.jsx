import * as React from "react";

export default function Modal({ id, titleId, onDismiss, children }) {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.classList.add("modal-open");
    return () => {
      dialog.close();
      document.body.classList.remove("modal-open");
    };
  }, []);

  function onBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    if (x < box.left || x > box.right || y < box.top || y > box.bottom)
      onDismiss();
  }

  return (
    <dialog
      ref={ref}
      id={id}
      aria-labelledby={titleId}
      onClick={onBackdrop}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      {children}
    </dialog>
  );
}
