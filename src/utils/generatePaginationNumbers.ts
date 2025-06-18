


export const generatePaginationNumbers = ( currentPage: number, totalPages: number ) => {

    // Si la cantidad de páginas es menor a 7, vamos a mostrar todas las páginas sin "...".
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1); // Genera un array de números del 1 al totalPages
    }



    // Si la pagina actual esta entre 1 y 3, mostramos las primeras 3, luego "..." y las últimas 2.
    if (currentPage <= 3) {
        return [
            ...Array.from({ length: 3 }, (_, i) => i + 1), // Primeras 3 páginas
            '...', // Indica que hay más páginas
            totalPages - 1, // Penúltima página
            totalPages // Última página
        ];
    }



    // Si la pagina actual esta entre las  ultimas 3 paginas, mostrar las primeras 2, "..." y las últimas 3.
    if (currentPage >= totalPages - 2) {
        return [
            1, // Primera página
            2, // Segunda página
            '...', // Indica que hay más páginas
            ...Array.from({ length: 3 }, (_, i) => totalPages - 2 + i) // Últimas 3 páginas
        ];
    }



    // Si la pagina actual esta en otro lugar en medio, mostramos la primera página, luego "...", pagina actual y las siguientes 2, luego "..." y las últimas 2.
    return [
        1, // Primera página
        '...', // Indica que hay más páginas
        currentPage - 1, // Página anterior a la actual
        currentPage, // Página actual
        currentPage + 1, // Página siguiente a la actual
        '...', // Indica que hay más páginas
        totalPages - 1, // Penúltima página
        totalPages // Última página
    ];


}