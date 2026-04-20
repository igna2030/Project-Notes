import { Category } from "./category";

export interface Note {
    id:number,
    title:string,
    content:string,
    date_created:Date,
    is_archived?:boolean,
    categories:Category[]
    width:number,
    height:number
}
