import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post.model';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  posts: Post[] = [];
  isEditing = false;
  successMessage = '';
  errorMessage = '';

  postForm: Post = this.getEmptyPost();

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  savePost(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all post fields.';
      this.successMessage = '';
      return;
    }

    if (this.isEditing) {
      this.postService.updatePost(this.postForm);
      this.successMessage = 'Post updated successfully.';
    } else {
      const { id, ...newPost } = this.postForm;
      this.postService.addPost(newPost);
      this.successMessage = 'Post added successfully.';
    }

    this.errorMessage = '';
    this.resetForm();
    this.loadPosts();
  }

  editPost(post: Post): void {
    this.postForm = { ...post };
    this.isEditing = true;
    this.successMessage = '';
    this.errorMessage = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deletePost(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this post?');

    if (confirmed) {
      this.postService.deletePost(id);
      this.loadPosts();
      this.resetForm();
      this.successMessage = 'Post deleted successfully.';
      this.errorMessage = '';
    }
  }

  resetForm(): void {
    this.postForm = this.getEmptyPost();
    this.isEditing = false;
  }

  private loadPosts(): void {
    this.posts = this.postService.getPosts();
  }

  private isFormValid(): boolean {
    return Boolean(
      this.postForm.title &&
      this.postForm.summary &&
      this.postForm.content &&
      this.postForm.author &&
      this.postForm.category &&
      this.postForm.image &&
      this.postForm.date
    );
  }

  private getEmptyPost(): Post {
    return {
      id: 0,
      title: '',
      summary: '',
      content: '',
      author: '',
      category: '',
      image: '',
      date: ''
    };
  }
}
