import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { Post } from '../../models/post.model';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, PostCardComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  latestPosts: Post[] = [];

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.latestPosts = this.postService.getPosts().slice(0, 3);
  }
}
