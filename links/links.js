// /links/links.js

const links = {
    home: [
        { href: "/", text: "Home" },
    ],
    guest: [
        { href: "/sign-up", text: "Sign Up" },
        { href: "/login", text: "Login" },
    ],
    nonMemberUser: [
        { href: "/join", text: "Join" },
    ],
    nonAdminUser: [
        { href: "/admin", text: "Become Admin"},
    ],
    user: [
        { href: "/message/new", text: "New Message" },
    ]
};

module.exports = links;