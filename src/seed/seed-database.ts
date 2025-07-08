import prisma from '../lib/prisma';
import { initialData } from './seed';
import { countries } from './seed-countries';



async function main() {

    //await Promise.all([
    //1 - Borrar Registros
    await prisma.orderAddress.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();


    await prisma.userAddress.deleteMany();
    await prisma.user.deleteMany();
    await prisma.country.deleteMany();

    await prisma.productImage.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    //]);

    const { categories, products, users } = initialData;

    //1 - Crear Usuarios
    await prisma.user.createMany({
        data: users
    });


    // Crear paises
    await prisma.country.createMany({
        data: countries
    });


    //2 - Crear Categorias
    const categoriesData = categories.map(category => ({
        name: category
    }))

    await prisma.category.createMany({
        data: categoriesData
    })



    // Consultar por categorias
    const categoriesDB = await prisma.category.findMany();  // Obtener todas las categorias de la base de datos

    const categoriesMap = categoriesDB.reduce((map, category) => {
        map[category.name.toLowerCase()] = category.id;  // Crear un mapa de categorias con el nombre como clave y el id como valor
        return map;

    }, {} as Record<string, string>);   //  primer <string, string> es el tipo de clave y el segundo es el tipo de valor. Ej: {name: 'shirt', id: '1234'} 

    //3 - Crear Productos
    products.forEach(async (product) => {

        const { type, images, sizes, ...rest } = product;  // Desestructurar el producto para obtener el tipo y las imagenes

        const dbProduct = await prisma.product.create({
            data: {
                ...rest,
                size: sizes,
                categoryId: categoriesMap[type],  // Obtener el id de la categoria del mapa creado anteriormente
            }
        })




        //4 - Crear Imagenes de Productos
        const imagesData = images.map(image => ({
            url: image,
            productId: dbProduct.id // Asignar el id del producto creado anteriormente
        }));

        await prisma.productImage.createMany({
            data: imagesData
        })
    });






    console.log('Seed Ejecutado...');
}




(() => {

    if (process.env.NODE_ENV == 'production') return;
    main()
})();