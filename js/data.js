const BOOKS_KEY = 'sellfor_books';

const initialCategories = [
    { id: 'fiction', name: 'Fiction', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjFn4mNzXdq8G4g7BUqAmt74flIBTx03POyiBCSM5uMLMijlzYMVULII38kwPgTcvEtcCkw4nVM9-wk5-AqLGvU3NThlMj8es1B1aZu41PeyOYoKEm14--0GLiXm0C0B07gdhzflAv4Zl6MzphQyHYTYdR0ZAmuJH3tqK1PqJWgoUfnM9fGl21O5VsOunmlbtv39NiHR08FJto_gn5sd-2hcs_pwi3gwogK05a7c6UIDnJOiCKUnp4cBI5xfBd43P-PlJml347O6Q', color: 'bg-primary/20' },
    { id: 'non-fiction', name: 'Non-Fiction', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2I2YIzsDmVFydB_lmOVhik-Xut8vggLesayWVboXAHV0bYnZQTm8uACHvOkcg3ibeS7OqU9BOVoRtZBYQ9_B15JDXPu_A1UgqAlzztMjYrAjyYnuOMV47-ebXAp5zLkpuZAJ6_0Jhbnho9H5Hc6gRPWIw_L5GvJDoaZa9WICXBWKJmIn-JL4CrIEFww86E9COAwNWbMDYzhdlzuLaSU7uXRqS1lnjQT7H0NiWENctMLOAO4MsJ9LywTjJUB2g6I4Nj3o9b3aXL6Y', color: 'bg-slate-800/40' },
    { id: 'fantasy', name: 'Fantasy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLjKtTT02ooAf0xKkG-hJOUw0dW-yzmj9LiqVEeD-mk1Ccq2ZgpWrEPlQc07c1HyJVNBm8h4z1yfHiUA_YC6rzDYbLIdvQLnh5aZOLQTstP-YMyHK4MTQjfQxSEG5Jl6BNZTexsUU-fVgbsfxxMpa0jaCaQp71YhZaSxAgwXnv27jh9hOpyQUTsJN0bN_XPcgSuDkDlxfVSXYqUwz0hj-2tiLXxZDMKNmgZY499VBOjheQA9orb7uatPV99JoRcfx7rhiioKeEW1o', color: 'bg-purple-900/30' },
    { id: 'romance', name: 'Romance', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP84y1I5ghF34_Onni1ept7hCWY1wU7nInWFIqBgZugbmBkjGAZHD9cGLej7-f0RtMVFBcKt9yaq2mtHZtl-62q7nApXYcQWHghMJBJvrv4vsLtpLX34FK208mWI3F3aPgHJffdpUPlv3S2qNoJO0YobAYHnZ4lX5XcTcltqH_E4H43HoX9R25d8G3_tXxTKJzsvhdsiZuQG2Yo8AgNXclEAr7w5ETQBM8D2kbABmM7oYWHKQwA5sE1eQPH0NFg5jBYq5TKaGMdXs', color: 'bg-pink-900/20' },
    { id: 'kids', name: 'Kids', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiagw33v_O-Rb4hUaxJdewoVBU9cN3vdTthjRAApwdniQLJKZuRi0phFJLST_mYkrjxORAZFYf2hiF2MsYbv64TL9hpa3SRWiWN6gbqFcHN7LlHffjc3OS7i8C1NhuQ6OVxZWegU_Jutj9W_xu7FHHfPtNBvWjY32JKqjtAYR57YSEFN4GeKVMVrGYCtBeKLi0fuIzAGRZd6jww51xbfnfr3HjLNCGDZ182XETRCb4k2LyEhYqElJQVNl1c0ajW3qAUrrvB6sq6DI', color: 'bg-yellow-600/20' },
    { id: 'self-help', name: 'Self-Help', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbEh4y9Ym7uWItrBNdL7uDFrtL5OVHUq6jvXbZyQcF8JVwYYYoMWnAxaDYH8fs1hH9q1Cx3wq-TJ_kT6ZFpQMREHGsgTXopBgRFl5iLaebD_zzOxRaHrYHpFLcQIMO5Pw9xExUf0k5nyfPEC_iZhIWS-4iDQlS8mLnuYXWo5ES1vkSqx-fgyDoMcAnH5DOhpnFP87-l3y8fU4XVvE5EA4F0t3xLr2RK50UewUawWXEsmrOnEICYVhFNweM4ZaXxTV5dqfA_06Bhb0', color: 'bg-green-900/20' }
];

const initialBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 14.99, rating: 4.8, category: 'fiction', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR5UGdbNkFBF3PFPtXgWiWt3jjsdRa19WqSv88ng3YmXA0zfvuKnvzf4f60FsTUNqa38xgmjLT7Gsq80Abczr8hpv-__8YfW9sIeAWRrCh7qLhwgIobx1Wcbsv2rlZcFS_sW1lZnxfz-oOqw2PD0DzSajtHADaRO1wGFN2jiBFn1vrSdF9CZPjjZcQcFQUNHaTh2YGDBCsb_FxRTXin-1AnUwb1n9xpdlL65rq2LKDqFrdP5X3pYp-sguehCQ1AKwmTUUpjLeU-S0', featured: true, description: 'A true classic of twentieth-century literature.', stock: 15 },
    { id: 2, title: 'Becoming', author: 'Michelle Obama', price: 18.50, rating: 4.9, category: 'non-fiction', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhOoeyLUIFqy6OJI3Y2froqyY2grI-hB-RUZ3_G8TjX5egvC_iJXijMnQ_TSG2GqdkgNr7ixuteN9uFV7eJnctFyhJSyxbFBJp2hbASOQEhAenL_Zcodo2ARSW1ZcV3v8LZzpKN6y3lhPJINXtUSntnnOSbsFosnuRy2CBv4DtXhvwZBdoDkchgsenNFDZ-y4CeNpvOHBgwNxxj1oAWeF9WoIj2L-AITJKqTH2TH6Ez4PaAoIcRKT-WqhAsMEm5eHoQm04h0QP6o0', featured: true, description: 'An intimate, powerful, and inspiring memoir.', stock: 24 },
    { id: 3, title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 12.00, rating: 4.7, category: 'fantasy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdJqxaC0kK1GusWz8gO2DJkAWUR0S3tsQsLVM3vgJbw9yfEAQVtUlsB1kRogyfsllC5TN9iZ5MKj1-7TuCkeI4r2q_T633TXSOMtPd_dxHNBX7r27e33njW2Fkp1uzn2__8C4k00yMBgmgAsod4GwqQNKC2BmJx6drPp17ga2vBodOy7nqz23ju6vCyTPGYc-d3M1f3bvDZyu93OFscqCwoUmV8fgVB7aNagfSUAcreuhMDaJCX3bNzRL5rf37xp1naH77zqLSdzI', featured: true, description: 'A great modern classic and the prelude to The Lord of the Rings.', stock: 8 },
    { id: 4, title: 'Atomic Habits', author: 'James Clear', price: 16.00, rating: 5.0, category: 'self-help', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCREyvmby-YKCD2g-ASgXdgVHy5qdlVus5YvEw2yrvLtw2vBANlRsw9lFXCaj0iyzX6Zswg-_NHq5vEEAUrDBbZEiTI-PZ_R5TDWgm78GsJsM1L-jjFX0CH-bt-agYpWRDL3XBtvX3Rb79RoNjLxVWKdQlIMt0ba_uKGteAgVqGhPptJ5cBUdRlEhBLNtfDi-6LcRRhwMbuEZkvPh4PmXj4AahoYqPaJEP8YUBA2IcMFteZ4ysclfOg3_AKohBzHde6111KKWNUPms', featured: true, description: 'An easy & proven way to build good habits.', stock: 42 },
    { id: 5, title: 'Project Hail Mary', author: 'Andy Weir', price: 22.00, rating: 4.9, category: 'fiction', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd488Y2QA32OXW-8eIXCwxEHAB4QS51hOfQf1XCWzeBoUm9D27Qu-WUUB9SXx2UNF_1CeJM9e6BqwK_rXInos_59fLxJfze8ApjcWck6TPKNBWW01o8U8yZW2IuyH3CgxNg65WPTeAGrJsW2mF6oH72OGzraUl22AVjGP-5QIN0CT_yb0TtFqGHTj2P9m3z1hF-93dNHtmPyFocWKoTWbuW4MHu0h6Pc_s5VUA0GKTEoS4Tg_NdLGjQqQaiJzfDTUI5BSKUfmIYNo', featured: true, description: 'A lone astronaut must save the earth from disaster.', stock: 12 },
    { id: 6, title: 'The Night Circus', author: 'Erin Morgenstern', price: 15.99, rating: 4.6, category: 'fantasy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAckaHzT6fP2u0EXz5N1QyUKTbTFEdCYNhZtwydtSs7sadSMR2xCJYKFDjQ2O-rULSpy-HCdGuHHj6xspIaDSV5FUDgQEEhxSRnOQp7m3e4vRFGn_5K75itLvEjZ13lpIFsLBXKAwez6T6ufMkN-toiw5WRCpliubXpubUDZ3VLc1hQuReOOx-Vo8uBYIKnTk1_E8TyjANmHD21wOzrZHETyYlAlL6h3iFPhlVTG03ICGYXsI1-pLDhqIpjgOqLMjPQ88QZyeopaaY', featured: true, description: 'A phantasmagorical fairy tale set among wandering tents.', stock: 7 }
];

function initBooks() {
    let stored = localStorage.getItem(BOOKS_KEY);
    if (!stored) {
        localStorage.setItem(BOOKS_KEY, JSON.stringify(initialBooks));
        return [...initialBooks];
    }
    return JSON.parse(stored);
}

function saveBooks(booksArray) {
    localStorage.setItem(BOOKS_KEY, JSON.stringify(booksArray));
    window.books = booksArray; // Update the global state securely
}

// Global data references
window.categories = initialCategories;
window.books = initBooks();
