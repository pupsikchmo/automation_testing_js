const HomePage = require('./pages/home.page');
const CategoryPage = require('./pages/category.page');
const SearchPage = require('./pages/search.page');

function pages(name) {
    const items = {
        home: new HomePage(),
        category: new CategoryPage(),
        search: new SearchPage(),
    };
    return items[name.toLowerCase()];
}

module.exports = { pages };