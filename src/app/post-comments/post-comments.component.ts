import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BlogPost } from '../blog-post.interface';
import { BlogService } from '../blog.service';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post-comments',
  imports: [DatePipe, RouterLink],
  templateUrl: './post-comments.component.html',
  styleUrl: './post-comments.component.css'
})
export class PostCommentsComponent implements OnInit {
  post: BlogPost = {
    id: 0,
    title: 'Not Found',
    content: 'This post does not exist.',
    dateCreated: new Date(),
    snippet: 'No details available.',
    tags: [],
    comments: [],
    userId: 0
  };

  private route = inject(ActivatedRoute);
  private blogService = inject(BlogService)

  ngOnInit(): void {

    // Access the parent's parameter
    this.route.parent?.paramMap.subscribe(params => {
      
      const idStr = params.get('id');
      
      if (idStr) {
        const postId = Number(idStr);
        this.post = this.blogService.getPostById(postId);
      } else {
        console.error('No post ID found in route');
      } 
    });
  }
}