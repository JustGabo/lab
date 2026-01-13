import React from 'react'
import { ProjectType } from '@/types'
import Image from 'next/image'
import Typography from './typography'
import Link from 'next/link'
interface ProjectCardProps {
    project: ProjectType
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Link href={project.link} target={project.out ? '_blank' : '_self'} className='h-[90dvh] rounded-sm flex relative items-center justify-center p-10 bg-[#F4F3F1]'>
        <div className='w-[83%] h-[34dvh] relative bg-none'>
            <Image src={project.image} alt={project.title} fill className='object-cover shadow-lg rounded-lg' />
        </div>

        <div className='flex items-center w-full absolute bottom-0 left-0 right-0 px-5 py-3 justify-between'>
                <Typography variant='small' weight='medium'>{project.title}</Typography>
                <Typography variant='small' weight='normal' className='text-neutral-400'>{project.description}</Typography>
        </div>
    </Link>
  )
}

export default ProjectCard