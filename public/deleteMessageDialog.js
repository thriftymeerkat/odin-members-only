const deleteMessageBtns = document.querySelectorAll('[data-delete-message]');
const cancelDeleteBtns = document.querySelectorAll('[data-cancel-delete]');

function showDeleteDialog(e) {
    const messageId = e.currentTarget.dataset.deleteMessage;
    const deleteDialog = document.querySelector(`[data-delete-message-dialog="${messageId}"]`);
    deleteDialog.showModal();
}

function hideDeleteDialog(e) {
    const messageId = e.currentTarget.dataset.cancelDelete;
    const deleteDialog = document.querySelector(`[data-delete-message-dialog="${messageId}"]`);
    deleteDialog.close();
}

deleteMessageBtns.forEach(btn => {
    btn.addEventListener('click', showDeleteDialog);
});

cancelDeleteBtns.forEach(btn => {
    btn.addEventListener('click', hideDeleteDialog);
});