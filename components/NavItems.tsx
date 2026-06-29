'use client'
import Link from "next/link";
import {cn} from "@/lib/utils";
import {usePathname} from "next/navigation";

const navItems = [
    {label:'Home',
        href:'/'},
    {label:'Companions',
    href:'/companions'},
    {label:'My Journey',
    href:'/my-journey'},
]

const NavItems = () => {
    const pathName = usePathname()
    return (
        <nav className='flex items-center gap-4'>
            {
                navItems.map((item, i) => {
                    return (
                        <Link href={item.href} key={i} className={cn(pathName === item.href && 'text-primary font-semibold')}>{item.label}</Link>
                    )
                })

            }

        </nav>
    )
}
export default NavItems;