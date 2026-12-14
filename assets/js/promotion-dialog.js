const promoDialog = document.querySelector("#promo-dialog");
const openPromoDialog = document.querySelector("#open-promo-dialog");
const closePromoDialog = document.querySelector("#close-promo-dialog");

if (!(promoDialog instanceof HTMLDialogElement) || !openPromoDialog || !closePromoDialog) {
    throw new Error("Os controles do modal da promoção não foram encontrados.");
}

openPromoDialog.addEventListener("click", () => promoDialog.showModal());
closePromoDialog.addEventListener("click", () => promoDialog.close());
