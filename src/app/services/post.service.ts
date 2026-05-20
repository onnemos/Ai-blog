import { Injectable } from '@angular/core';
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private storageKey = 'blog_posts';

  private defaultPosts: Post[] = [
    {
      id: 1,
      title: 'How AI Helps Students Learn Faster',
      summary: 'AI tools can explain lessons, summarize notes, and help students practice better.',
      content: 'Artificial intelligence is now used by many students to understand difficult topics. AI tools can give simple explanations, create examples, and help with revision. These tools are useful, but students should still think critically and check information carefully.',
      author: 'Mina El Amrani',
      category: 'AI',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
      date: '2026-04-15'
    },
    {
      id: 2,
      title: 'Why Programming Practice Matters',
      summary: 'Learning programming becomes easier when students build small projects regularly.',
      content: 'Programming is not learned only by reading theory. Students improve when they write code, make mistakes, and fix errors. Small projects such as calculators, blogs, and task lists are good ways to practice logic and problem solving.',
      author: 'Yassine Benali',
      category: 'Programming',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
      date: '2026-04-20'
    },
    {
      id: 3,
      title: 'Building Simple Websites with Angular',
      summary: 'Angular components make it easier to organize pages, services, and reusable UI parts.',
      content: 'Angular is a useful framework for building web applications. A simple Angular project can be divided into pages, components, services, and models. This structure helps students keep their code clean and easier to understand.',
      author: 'Sara Haddad',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
      date: '2026-04-25'
    },
    {
      id: 4,
      title: 'Using AI for Research Projects',
      summary: 'AI can support research by helping with ideas, summaries, and organization.',
      content: 'Students can use AI tools during research projects to explore ideas, summarize articles, and organize notes. AI should not replace original work, but it can save time and make the research process more structured.',
      author: 'Nour El Fassi',
      category: 'AI',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
      date: '2026-05-01'
    },
    {
      id: 5,
      title: 'Time Management for Tech Students',
      summary: 'Balancing coding, exams, and projects is easier with a simple weekly plan.',
      content: 'Technology students often have programming assignments, exams, and group projects at the same time. A weekly schedule can help them divide work into small tasks. Good time management reduces stress and improves project quality.',
      author: 'Karim Mansouri',
      category: 'Student Life',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80',
      date: '2026-05-06'
    },
    {
      id: 6,
      title: 'Responsive Design with Bootstrap',
      summary: 'Bootstrap helps create clean layouts that work on phones, tablets, and computers.',
      content: 'Bootstrap is popular because it provides ready-to-use classes for grids, buttons, forms, and cards. Students can use Bootstrap to build responsive websites without writing too much CSS. It is a good choice for simple academic projects.',
      author: 'Lina Berrada',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80',
      date: '2026-05-12'
    }
  ];

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      this.savePosts(this.defaultPosts);
    }
  }

  getPosts(): Post[] {
    const posts = localStorage.getItem(this.storageKey);
    return posts ? JSON.parse(posts) : [...this.defaultPosts];
  }

  getPostById(id: number): Post | undefined {
    return this.getPosts().find((post) => post.id === id);
  }

  addPost(post: Omit<Post, 'id'>): void {
    const posts = this.getPosts();
    const newPost: Post = {
      ...post,
      id: this.getNextId(posts)
    };

    posts.push(newPost);
    this.savePosts(posts);
  }

  updatePost(updatedPost: Post): void {
    const posts = this.getPosts().map((post) =>
      post.id === updatedPost.id ? updatedPost : post
    );

    this.savePosts(posts);
  }

  deletePost(id: number): void {
    const posts = this.getPosts().filter((post) => post.id !== id);
    this.savePosts(posts);
  }

  getCategories(): string[] {
    return [...new Set(this.getPosts().map((post) => post.category))];
  }

  private savePosts(posts: Post[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(posts));
  }

  private getNextId(posts: Post[]): number {
    if (posts.length === 0) {
      return 1;
    }

    return Math.max(...posts.map((post) => post.id)) + 1;
  }
}
