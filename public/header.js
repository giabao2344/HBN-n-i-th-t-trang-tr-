document.addEventListener('DOMContentLoaded', () => {

    const user =
        JSON.parse(localStorage.getItem('user'));

    const guestButtons =
        document.getElementById('guestButtons');

    const userBox =
        document.getElementById('userBox');

    const username =
        document.getElementById('username');

    const avatar =
        document.getElementById('avatar');


    // Nếu đã login
    if (user) {

        if (guestButtons) {
            guestButtons.classList.add('hidden');
        }

        if (userBox) {

            userBox.classList.remove('hidden');

            userBox.classList.add('flex');
        }

        if (username) {
            username.innerText = user.name;
        }

        if (avatar) {

            avatar.innerText =
                user.name.charAt(0).toUpperCase();
        }
    }

});


// Logout
function logout() {

    localStorage.removeItem('user');

    window.location.href = 'index.html';
}