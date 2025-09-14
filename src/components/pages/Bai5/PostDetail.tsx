import { useParams } from "react-router-dom"

export default function PostDetail() {
  const posts = JSON.parse(localStorage.getItem("posts") || "[]")
  const param = useParams()
  const post = posts.find((p: any) => String(p.id) === String(param.id))

  return (
    <div>
      <h2 className="fw-bold fs-2">{post?.name}</h2>
      <br />
      <p>{post?.content}</p>
    </div>
  )
}
