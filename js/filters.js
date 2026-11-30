
/* =========================================
   GANDTT PRODUCTS
   Product Filtering and Sorting
========================================= */


export function filterProducts(

    products,

    {
        search = "",
        category = "all",
        form = "all",
        sort = "default"
    } = {}

) {

    const searchTerm =
        search.trim().toLowerCase();


    const results = products.filter(product => {


        /* Search condition */

        const matchesSearch =

            product.name
                .toLowerCase()
                .includes(searchTerm);


        /* Category condition */

        const matchesCategory =

            category === "all"

            || product.category === category;


        /* Product form condition */

        const matchesForm =

            form === "all"

            || product.forms.includes(form);


        /* Combined conditions */

        return (

            matchesSearch

            && matchesCategory

            && matchesForm

        );

    });


    /* Alphabetical sorting */

    if (sort === "name-asc") {

        results.sort((a, b) =>

            a.name.localeCompare(b.name)

        );

    }


    if (sort === "name-desc") {

        results.sort((a, b) =>

            b.name.localeCompare(a.name)

        );

    }


    return results;

}
