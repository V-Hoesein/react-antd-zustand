import { Button as AntButton, ButtonProps } from 'antd'

interface CustomButtonProps extends ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger'
}

export function Button({ variant = 'primary', ...props }: CustomButtonProps) {
  const getButtonType = () => {
    switch (variant) {
      case 'secondary':
        return 'default'
      case 'danger':
        return 'primary'
      default:
        return 'primary'
    }
  }

  return (
    <AntButton
      type={getButtonType()}
      danger={variant === 'danger'}
      {...props}
    />
  )
}
