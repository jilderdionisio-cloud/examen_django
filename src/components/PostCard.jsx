import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

function PostCard({ post }) {
  return (
    <Card className="h-full transition-shadow hover:shadow-md">
      <CardHeader>
        <CardDescription>
          Post #{post.id} · Usuario {post.userId}
        </CardDescription>
        <CardTitle className="text-xl capitalize leading-snug">{post.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">{post.body}</p>
      </CardContent>
    </Card>
  )
}

export default PostCard
