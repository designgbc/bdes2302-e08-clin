export const instant = false;

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export default async function Page({params}) {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {id} = await params;
  

  const { data: images } = await supabase.from('images').select()

  return (
    <ul className="text-center">
      {images?.map((image) => (
        <li key={image.id}>
          <h1 className="font-bold mb-3">{image.name}</h1> 
          <img className="h-30 w-30 object-cover mx-auto" src={image.url}/>
          </li>
      ))}
    </ul>
  )
}