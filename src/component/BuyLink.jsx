export default function BuyLink({ as: Tag = 'a', children, ...props }) {
  return <Tag className="buy" {...props}>{children}</Tag>
}
