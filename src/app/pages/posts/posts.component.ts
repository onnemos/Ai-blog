import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { Post } from '../../models/post.model';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [FormsModule, PostCardComponent],
  templateUrl: './posts.component.html'
})
export class PostsComponent implements OnInit {
  posts: Post[] = [];
  categories: string[] = [];
  searchText = '';
  selectedCategory = '';

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.posts = this.postService.getPosts();
    this.categories = this.postService.getCategories();
  }

  get filteredPosts(): Post[] {
    return this.posts.filter((post) => {
      const matchesTitle = post.title.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesCategory = !this.selectedCategory || post.category === this.selectedCategory;
      return matchesTitle && matchesCategory;
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedCategory = '';
  }
}
