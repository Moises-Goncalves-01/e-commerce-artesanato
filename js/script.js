const productModal = document.getElementById('productModal');

if (productModal) {
  productModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;

    const title = button.getAttribute('data-product-title');
    const description = button.getAttribute('data-product-description');
    const image = button.getAttribute('data-product-image');

    const modalTitle = productModal.querySelector('.modal-title');
    const modalProductTitle = productModal.querySelector('#modalProductTitle');
    const modalProductDescription = productModal.querySelector(
      '#modalProductDescription'
    );
    const modalProductImage = productModal.querySelector('#modalProductImage');

    modalTitle.textContent = title;
    modalProductTitle.textContent = title;
    modalProductDescription.textContent = description;
    modalProductImage.src = image;
  });
}
