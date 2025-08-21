interface PrudectResponse{
    id:string;
    name:string;
    description:string;
    price:number;
    discount: string;
    stock: number;
    categoryId: string;
    category: string;
    productImages: string[];
    createdAt: string;
    updatedAt: string;
}

interface ProductRequste{
    name:string;
    description:string;
    price:number;
}

export type {
    ProductRequste,
    PrudectResponse,
}