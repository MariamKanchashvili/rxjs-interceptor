export interface Category {
 id: number,
name: string,
imageUrl: string,
description: string,
canDelete: boolean,
}

export interface Product{
        id: number,
    stock: number,
        name: string,
        brand: string,
        model: string,
        price:number,
        imageUrl: string,
        isFavorite: boolean,
        rating: number,
        createdAt: string,
        canDelete:boolean,
}

export interface CategoryResponse{
    data:Category[]
}
export interface ProductResponse{
   data: {
    currentPage: number;
    hasMore: boolean;
    items: Product[];
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
 
  
    }
