import { useEffect, useRef } from 'react';
import OrderForm from './OrderForm.jsx';

export default function OrderDialog({ productName, onClose, onSuccess }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) {
      dialog.showModal();
    }
    titleRef.current?.focus({ preventScroll: true });
    function onCancel(event) {
      event.preventDefault();
      onClose();
    }
    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, [onClose]);

  return (
    <dialog
      className="order-dialog"
      ref={dialogRef}
      aria-labelledby="order-dialog-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          titleRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      <h2 className="order-dialog__title" id="order-dialog-title" tabIndex={-1} ref={titleRef}>Оформление заявки</h2>
      <p className="order-dialog__product" hidden={!productName}>
        {productName ? `Выбранный товар: ${productName}` : ''}
      </p>
      <OrderForm
        variant="dialog"
        productLabel={productName}
        onClose={() => {
          dialogRef.current?.close();
          onClose();
        }}
        onSuccess={(text) => {
          dialogRef.current?.close();
          onSuccess(text);
        }}
      />
    </dialog>
  );
}
