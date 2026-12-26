// Satu-satunya pintu data. Saat pindah ke Exantara, ganti isi fungsi di sini saja.
import { campaign } from '@/content/media'
import { posts } from '@/content/posts'
import { products } from '@/content/products'
import { home, site } from '@/content/site'

export const getSite = async () => site
export const getHome = async () => home
export const getLoginPhoto = async () => campaign.topiDekat
export const getProducts = async () => products
export const getProduct = async (slug: string) => products.find((p) => p.slug === slug)
export const getPosts = async () => posts
export const getPost = async (slug: string) => posts.find((p) => p.slug === slug)
