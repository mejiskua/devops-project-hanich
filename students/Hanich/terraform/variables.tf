variable "aws_region" {
  description = "AWS region for infrastructure"
  type        = string
  default     = "us-east-1"
}

variable "instance_type" {
  description = "EC2 instance type (Free Tier)"
  type        = string
  default     = "t2.micro"
}

variable "key_name" {
  description = "Name of the existing AWS EC2 Key Pair"
  type        = string
  default     = "devops-key"
}

variable "student_name" {
  description = "Student identifier for tagging resources"
  type        = string
  default     = "Hanich"
}
